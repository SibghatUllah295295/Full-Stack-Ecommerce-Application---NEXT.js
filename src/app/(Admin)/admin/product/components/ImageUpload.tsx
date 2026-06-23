
import { Trash } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { CldUploadWidget } from 'next-cloudinary';
import { Upload } from "lucide-react";

interface ImageUploadProps {
    values: any,
    onChange: (url: string[]) => void,
    onRemove: (url: string) => void,
}

const ImageUpload: React.FC<ImageUploadProps> = ({
    values,
    onChange,
    onRemove,
}) => {

    let urlData: string[] = [];
    const onUpload = (result: any) => {
        const url: string = result.info.secure_url;
        urlData.push(url);

        onChange(urlData);
    }
    const handleDelete = ({ url }: { url: string }) => {
        onRemove(url);
    }
    return (
        <div>
            <div className='flex flex-row flex-wrap gap-4 items-center'>
                {
                    values.map((billboard: string, index: any) => {

                        return (
                            <div className="relative w-[200px] h-[200px]" key={index}>
                                <Button variant="destructive" size="icon" className="z-10 absolute right-3 top-3" onClick={() => handleDelete({ url: billboard })}>
                                    <Trash className="w-4 h-4" />
                                </Button>
                                <Image
                                    fill
                                    className="object-cover"
                                    src={billboard}
                                    alt=" Upload Again"
                                    priority={true}
                                    unoptimized={true}
                                />
                            </div>
                        )
                    })
                }
            </div>

            <CldUploadWidget onSuccess={onUpload} uploadPreset="firstpreset">
                {({ open }) => {

                    const onClick = () => {
                        open();
                    }
                    return (
                        <Button onClick={onClick} variant="outline" className="mt-3 mb-3">
                            <Upload />
                            Upload an Image
                        </Button>
                    );
                }}
            </CldUploadWidget>


        </div>
    )
}

export default ImageUpload;