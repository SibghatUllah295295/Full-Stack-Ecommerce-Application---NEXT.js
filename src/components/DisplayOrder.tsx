export default function OrderSuccess({ userData }: { userData: any }) {
    return (
        <div>
            <h1>Order Confirmed!</h1>
            {userData && (
                <div>
                    <p>Name: {userData.name}</p>
                    <p>Email: {userData.email}</p>
                    <p>Payment ID: {userData.paymentId}</p>
                    <a href={userData.receipt_url}>View Receipt</a>
                </div>
            )}
        </div>
    );
}