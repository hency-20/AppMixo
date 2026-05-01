import React from 'react'
import { useFormik } from 'formik';
import api from '../api/axios';
import { toast } from 'react-toastify';

const BookingForm = ({ setModalOpen, fetchRooms }) => {

    const convertTime = (da, val) => {

        const [hour, minute] = val.split(":");
        console.log("here", hour, minute);

        const newDate = new Date(da);
        newDate.setHours(hour);
        newDate.setMinutes(minute);
        newDate.setSeconds(0);
        newDate.setMilliseconds(0)

        const formDate = newDate.toISOString();
        console.log(formDate, "after set");


        return formDate;
    }
    const submitData = async (data) => {

        const sTime = convertTime(data.date, data.sTime);
        const eTime = convertTime(data.date, data.eTime);
        console.log(sTime, eTime);

        try {
            const res = await api.post("/booking", { roomId: data.room, sTime, eTime, userEmail: data.email });
            console.log(res);
            toast.success("Booking competed successfuly");
            setModalOpen(false);
            await fetchRooms()

        } catch (error) {
            console.error(error);
            toast.error(error.message)
        }
    }

    const formik = useFormik({
        initialValues: {
            room: "",
            date: "",
            sTime: "",
            eTime: "",
            email: ""
        },
        onSubmit: values => {
            console.log(values, "after submit");
            const res = submitData(values)

        }
    })
    return (
        <div className='fixed inset-0 bg-black flex items-center justify-center '>
            <div className='bg-white flex justify-center items-center p-5 relative rounded-lg'>
                <span className='font-bold absolute right-2 top-1' onClick={() => setModalOpen(false)}>X</span>
                <div>
                    <form onSubmit={formik.handleSubmit} className='p-2 flex flex-col gap-2 text-center justify-center'>
                        <div className='flex gap-2'>
                            <label htmlFor="room" className='font-bold text-gray-700'>Room</label>
                            <select name="room" id="room" className='border p-1 rounded-sm' onChange={formik.handleChange} value={formik.values.room}>
                                <option value="" disabled>select here</option>
                                <option value="69f45a12440e065b784dd6b8">Blue</option>
                                <option value="69f45a12440e065b784dd6b9">Red</option>
                                <option value="69f45a12440e065b784dd6ba">Yellow</option>
                            </select>
                        </div>

                        <div className='flex gap-2 text-center items-center'>
                            <label htmlFor="date" className='font-bold text-gray-700'>Date</label>
                            <input type="date" name="date" id="date" className='border p-1 rounded-sm' onChange={formik.handleChange} value={formik.values.date} />
                        </div>
                        <div className='flex gap-2  text-center items-center'>
                            <label htmlFor="sTime" className='font-bold text-gray-700'>Start Time</label>
                            <input type="text" name='sTime' placeholder='HH:MM' className='border p-1 rounded-sm' onChange={formik.handleChange} value={formik.values.sTime} />
                        </div>
                        <div className='flex gap-2  text-center items-center'>
                            <label htmlFor="sTime" className='font-bold text-gray-700'>End Time</label>
                            <input type="text" name='eTime' placeholder='HH:MM' className='border p-1 rounded-sm' onChange={formik.handleChange} value={formik.values.eTime} />
                        </div>
                        <div className='flex gap-2  text-center items-center'>
                            <label htmlFor="email" className='font-bold text-gray-700'>User Email</label>
                            <input type="text" name='email' placeholder='Enter your email' className='border p-1 rounded-sm' onChange={formik.handleChange} value={formik.values.email} />
                        </div >
                        <button className='mt-2 bg-black text-white p-2 rounded-md' type='submit'>Submit</button>
                    </form>
                </div>
            </div>

        </div>
    )
}

export default BookingForm