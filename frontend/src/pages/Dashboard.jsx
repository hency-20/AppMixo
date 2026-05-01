import React from 'react'
import { useEffect } from 'react'
import api from '../api/axios'
import { useState } from 'react'
import BookingForm from '../components/BookingForm'

const Dashboard = () => {

    const [rooms, setRooms] = useState([]);
    const [selectRoomId, setSelectedRoomId] = useState("");
    const [bookingData, setBookingData] = useState([]);
    const [openModal, setModalOpen] = useState(false);

    const fetchRooms = async () => {
        const { data } = await api.get("/rooms");
        console.log(data.data, "here");
        setRooms(data.data)

    }
    useEffect(() => {
        fetchRooms()
    }, [])

    const fetchSlots = async () => {
        setBookingData([])
        const { data } = await api.get("/booking");
        console.log(data.data, 'slot data');
        const slots = data.data

        const filterSlot = slots.filter((sl) => sl.roomId === selectRoomId)

        setBookingData(filterSlot)

    }
    useEffect(() => {
        fetchSlots()

    }, [selectRoomId])
    return (
        <>
            <div>
                <div className='bg-black p-3 text-white flex justify-center items-center'>
                    <div className=' font-bold'>Smart Booking </div>
                    <button className='flex ml-auto bg-green-700 px-5 py-2 rounded-lg' onClick={() => setModalOpen(true)}>Book</button>
                </div>

                <div className='flex gap-2 p-2 text-center items-center justify-center'>
                    {
                        rooms.map((room) => (
                            <div key={room._id} className="bg-blue-600 p-3 rounded-lg px-5" onClick={() => setSelectedRoomId(room._id)}>{room.name}</div>
                        ))
                    }

                </div>
                <div>
                    {bookingData.length > 0 ? (<div>
                        {bookingData.map((data) => (
                            <div key={data._id} className='border rounded-lg m-2 p-3 bg-black text-white flex flex-col gap-2'>
                                <div className='p-1'>Room: {data.roomId} </div>
                                <div className='p-1'>Time Range: {data.startTime}-{data.endTime}</div>
                                <div className='p-1'>Email: {data.userEmail}</div>
                            </div>
                        ))}

                    </div>) : (<></>)}
                </div>
            </div>

            {
                openModal && (<BookingForm setModalOpen={setModalOpen} fetchRooms={fetchRooms} />)
            }
        </>
    )
}

export default Dashboard