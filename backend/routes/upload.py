import uuid
import boto3
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel

from backend.api.deps import get_current_admin_user
from backend.core.config import settings
from backend.models.user import User

router = APIRouter()

class PresignedUrlRequest(BaseModel):
    filename: str
    content_type: str

class PresignedUrlResponse(BaseModel):
    url: str
    fields: dict
    final_image_url: str

@router.post("/presigned-url", response_model=PresignedUrlResponse)
def generate_presigned_url(
    request: PresignedUrlRequest,
    current_admin: User = Depends(get_current_admin_user)
):
    """
    Generate an AWS S3 Presigned POST URL.
    This allows the frontend to upload a file directly to the S3 bucket securely.
    """
    if not settings.AWS_ACCESS_KEY_ID or not settings.AWS_SECRET_ACCESS_KEY:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="AWS credentials are not configured on the server."
        )

    s3_client = boto3.client(
        's3',
        region_name=settings.AWS_REGION,
        aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
        aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY
    )
    
    # Generate a unique, safe filename
    ext = request.filename.split('.')[-1] if '.' in request.filename else 'bin'
    unique_filename = f"uploads/{uuid.uuid4()}.{ext}"
    
    try:
        # Generate the presigned URL that allows the frontend to upload up to 10MB
        presigned_post = s3_client.generate_presigned_post(
            Bucket=settings.AWS_S3_BUCKET,
            Key=unique_filename,
            Fields={"Content-Type": request.content_type},
            Conditions=[
                {"Content-Type": request.content_type},
                ["content-length-range", 0, 10485760]  # Max 10MB
            ],
            ExpiresIn=3600 # 1 Hour expiry
        )
        
        # Calculate what the final public URL will be
        final_url = f"https://{settings.AWS_S3_BUCKET}.s3.{settings.AWS_REGION}.amazonaws.com/{unique_filename}"
        
        return PresignedUrlResponse(
            url=presigned_post["url"],
            fields=presigned_post["fields"],
            final_image_url=final_url
        )
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
