'use client';

import { Trash, Upload } from 'lucide-react';
import Image from 'next/image';
import { CldUploadWidget } from 'next-cloudinary';
import { useState, useEffect } from "react";

interface ImageUploadProps {
    values: any,
    onChange: (url: string) => void,
    onRemove: (url: string) => void,
}

const ImageUpload: React.FC<ImageUploadProps> = ({
    values,
    onChange,
    onRemove,
}) => {
    const [isMounted, setIsMounted] = useState<boolean>(false);
    const onUpload = (result: any) => {
        onChange(result.info.secure_url);
    }

    useEffect(() => {
        if (!isMounted) {
            setIsMounted(true);
        }
    }, [])

    if (!isMounted) {
        return '';
    }

    return (
        <div>
            {
                values.map((billboard: string, index: any) => {
                    return (
                        <div className="relative w-[250px] h-[250px]" key={index}>
                            <button className="z-10 absolute right-3 top-3" onClick={() => onRemove(billboard)}>
                                <Trash className="w-8 h-8 bg-red-500 text-3xl p-1 rounded-md hover:bg-red-400 cursor-pointer active:bg-red-800  text-white" />
                            </button>
                            <Image
                                fill
                                className="object-cover border border-transparent rounded-md hover:scale-110 transition-all duration-100 cursor-pointer"
                                src={billboard}
                                alt="Billboard Image"
                                unoptimized={true}
                                priority={true}
                            />
                        </div>
                    )
                })
            }

            <CldUploadWidget onSuccess={onUpload} uploadPreset="firstpreset">
                {({ open }) => {

                    const onClick = () => {
                        open();
                    }
                    return (
                        <button onClick={onClick} className="mt-3 mb-3 flex flex-row gap-1 border border-blue-500 p-2 rounded-md hover:bg-blue-500 hover:text-white cursor-pointer active:bg-blue-800">
                            <Upload />
                            Upload an Image
                        </button>
                    );
                }}
            </CldUploadWidget>


        </div>
    )
}

export default ImageUpload;