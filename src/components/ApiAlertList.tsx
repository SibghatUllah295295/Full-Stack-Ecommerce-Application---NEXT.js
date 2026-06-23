import ApiAlert from "./ApiAlert"

interface ApiAlertListProps {
    dataArray: { title: string, upcomingUrl: string, variant: "public" | "admin" }[]
}

const ApiAlertList: React.FC<ApiAlertListProps> = ({ dataArray }) => {

    return (
        <>
            {
                dataArray.map((data, index) => {

                    return (
                        <ApiAlert key={index} title={`${data.title}`} description={`${process.env.NEXT_PUBLIC_BASEURL}/api/${data.upcomingUrl}`} variant={`${data.variant}`} />
                    )
                })
            }
        </>
    )
}

export default ApiAlertList;