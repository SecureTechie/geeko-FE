'use client'

import { IKContext, IKUpload } from 'imagekitio-react'
import { useRef } from 'react'
import { ImageState } from '../../types'

const urlEndpoint = process.env.NEXT_PUBLIC_IMAGE_KIT_ENDPOINT
const publicKey = process.env.NEXT_PUBLIC_IMAGE_KIT_PUBLIC_KEY

const authenticator = async () => {
  try {
    const response = await fetch("http://localhost:3000/api/upload");

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Request failed with status ${response.status}: ${errorText}`
      );
    }

    const data = await response.json();
    const { signature, expire, token } = data;
    return { signature, expire, token };
  } catch (error: any) {
    throw new Error(`Authentication request failed: ${error.message}`);
  }
};

interface UploadProps {
  setImg: React.Dispatch<React.SetStateAction<ImageState>>
}

const Upload = ({ setImg }: UploadProps) => {
  const ikUploadRef = useRef<any>(null);
  const onError = (err: any) => {
    console.log("Error", err);
  };

  const onSuccess = (res: any) => {
    console.log("Success", res);
    setImg((prev: ImageState) => ({ ...prev, isLoading: false, dbData: res }));
  };

  const onUploadProgress = (progress: any) => {
    console.log("Progress", progress);
  };

  const onUploadStart = (evt: any) => {
    const file = evt.target.files[0];

    const reader = new FileReader();
    reader.onloadend = () => {
      setImg((prev: ImageState) => ({
        ...prev,
        isLoading: true,
        aiData: {
          inlineData: {
            data: (reader.result as string).split(",")[1],
            mimeType: file.type,
          },
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <IKContext
      urlEndpoint={urlEndpoint}
      publicKey={publicKey}
      authenticator={authenticator}
    >
      <IKUpload
        fileName="test-upload.png"
        onError={onError}
        onSuccess={onSuccess}
        useUniqueFileName={true}
        onUploadProgress={onUploadProgress}
        onUploadStart={onUploadStart}
        style={{ display: "none" }}
        ref={ikUploadRef}
      />
      {
        <label onClick={() => ikUploadRef.current?.click()}>
          <img src="/attachment.png" alt="" />
        </label>
      }
    </IKContext>
  );
};

export default Upload;
