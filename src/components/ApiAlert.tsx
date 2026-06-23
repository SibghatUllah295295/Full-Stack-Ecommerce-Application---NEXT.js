import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Server } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Copy } from "lucide-react";
import toast from 'react-hot-toast';

interface ApiAlertProp {
    title: string;
    description: string;
    variant: 'public' | 'admin';
}

const ApiAlert: React.FC<ApiAlertProp> = ({ title, description, variant }) => {

    const textMap: any = {
        'public': 'Public',
        'admin': 'Admin',
    }

    const variantMap: any = {
        'public': 'primary',
        'admin': 'destructive',
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(description);
        toast.success('Copied to clipboard');
    }

    return (
        <Alert>
            <AlertTitle className="flex flex-row gap-2">
                <Server size={15} />
                <p>{title}</p>
                <Badge variant={variantMap[variant]} className="relative bottom-1">
                    {textMap[variant]}
                </Badge>
            </AlertTitle>
            <AlertDescription className=" flex justify-between items-center">
                <div className='text-sm bg-muted font-mono'>
                    <p>{description}</p>
                </div>
                <div className="bg-muted p-2 rounded-md flex flex-row justify-between items-center cursor-pointer" onClick={handleCopy}>
                    <Copy />
                </div>
            </AlertDescription>
        </Alert>
    )
}

export default ApiAlert;