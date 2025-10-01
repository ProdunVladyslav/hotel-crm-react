import BookingSummary from "./BookingSummary/BookingSummary";
import RevenueStats from "./RevenueStats/RevenueStats";

function Dashboard() {
    return (
        <>
            <h2>
                <BookingSummary></BookingSummary>
                <RevenueStats></RevenueStats>
            </h2>
        </>
    );
}

export default Dashboard;