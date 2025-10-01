import GuestHistory from "./GuestHistory/GuestHistory";
import GuestProfile from "./GuestProfile/GuestProfile";

function Guests() {
    return ( 
        <>
            <p>Гості</p>
            <GuestProfile></GuestProfile>
            <GuestHistory></GuestHistory>
        </>
    );
}

export default Guests;