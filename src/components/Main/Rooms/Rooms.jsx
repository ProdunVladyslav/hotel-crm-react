import RoomDeatils from "./RoomDeatils/RoomDetails";
import RoomList from "./RoomList/RoomList";

function Rooms() {
    return (
        <>
            <h2>Номери</h2>
            <RoomList></RoomList>
            <RoomDeatils></RoomDeatils>
        </>
    );
}

export default Rooms;