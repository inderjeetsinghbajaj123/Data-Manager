import React, { useEffect, useState } from 'react'
import { useRef } from 'react'


import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {

    const [passwordArray, setpasswordArray] = useState([])
    const ref = useRef()
    const [form, setform] = useState({ username: "", mobile: "", ID: "", password: "" })
    const passwordref = useRef()

    useEffect(() => {
        let passwords = localStorage.getItem("passwords")
        let passwordArray;

        if (passwords) {
            setpasswordArray(JSON.parse(passwords))
        }

    }, [])


    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        navigator.clipboard.writeText(text)
    }

    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const savepassword = () => {
        if (form.ID.length > 3 && form.username.length > 3 && form.password.length > 3 && form.mobile > 3) {

            console.log(form)
            setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            setform({ username: "", mobile: "", ID: "", password: "" })
            localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            console.log([...passwordArray, form])
            toast('Data saved!', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }

        else {
            toast('Error:Password not saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        }
    }
    const deletepassword = (id) => {

        let c = confirm("Do you want to delete data")
        if (c) {
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            toast('Data deleted!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }

    const editpassword = (id) => {
        setform(passwordArray.filter(i => i.id === id)[0])
        setpasswordArray(passwordArray.filter(item => item.id !== id))
    }


    const showpassword = () => {
        passwordref.current.type = "text"
        if (ref.current.src.includes("hide.png")) {
            ref.current.src = "vis.png"
            passwordref.current.type = "text"
        }
        else {

            ref.current.src = "hide.png"
            passwordref.current.type = "password"
        }
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />


            <div className=" bg-cyan-900  p-3 md:mycontainer min-h-[88.2vh] overflow-auto ">
                <h1 className='text-4xl font-bold text-center'>
                    <span className="text-green-400">&lt;</span>
                    Data
                    <span className='text-green-400'>OP/&gt;</span> 
                </h1>
                <p className='text-green-400 text-lg text-center'>YOUR DATA MANAGER</p>
                <div className=' flex flex-col p-4 gap-8 text-black items-center'>
                    <input value={form.username} onChange={handlechange} className='bg-white rounded-full border  border-green-400 w-full p-4 py-1' type="text" id='username' name='username' placeholder='ENTER YOUR NAME' />

                    <div className='flex flex-col md:flex-row w-full gap-8 justify-between'>
                        <input value={form.mobile} onChange={handlechange} id='mobile' className='bg-white rounded-full border  border-green-400 w-full p-4 py-1 ' type="number" name='mobile' placeholder='MOBILE NUMBER' />
                        <input value={form.ID} onChange={handlechange} className='bg-white rounded-full border  border-green-400 w-full p-4 py-1' type="text" id='ID' name='ID' placeholder='ID' />
                    </div>


                    <div className='relative'>
                        <input ref={passwordref} value={form.password} onChange={handlechange} className='bg-white  rounded-full border  border-green-400 p-4 py-1' type="password" name="password" id='password' placeholder='PASSWORD' />
                        <span className='absolute right-4 cursor-pointer ' onClick={showpassword}><img ref={ref} width={30} height={10} src="vis.png" alt="" /></span>
                    </div>

                    <button onClick={savepassword} className='flex justify-center items-center bg-green-500 rounded-full px-4 py-2 gap-2 border border-green-800  hover:bg-green-400 hover:border hover:border-black'>
                        <lord-icon
                            src="https://cdn.lordicon.com/vjgknpfx.json"
                            trigger="hover"
                            colors="primary:#121331,secondary:#000000">
                        </lord-icon>
                        SAVE DATA</button>

                </div>

                <div className="passwords">
                    <h2 className='font-bold text-xl py-4 text-white'>YOUR PASSWORDS</h2>

                    {passwordArray.length === 0 && <div className='text-white'>NO PASSWORDS TO SHOW</div>}
                    {passwordArray.length != 0 && <table className='table-auto w-full rounded-md overflow-hidden mb-10'>
                        <thead className=' text-white bg-green-500'>
                            <tr>
                                <th className="py-2">USERNAME</th>
                                <th className=" py-2">MOBILE</th>
                                <th className=" py-2">ID</th>
                                <th className=" py-2">PASSWORD</th>
                                <th className=" py-2">RESET</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-300'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className=" py-2 text-center ">
                                        <div className=" flex items-center justify-center">
                                            {item.username}
                                            <div className="lordiconcopy size-7 cursor-pointer " onClick={() => { copyText(item.username) }}>

                                                <lord-icon
                                                    src="https://cdn.lordicon.com/dtgwpusw.json"
                                                    trigger="hover"
                                                    stroke="bold"
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}>
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className=" py-2 text-center  ">
                                        <div className=" flex items-center justify-center">
                                            <span>{item.mobile}</span>
                                            <div className="lordicon size-7 cursor-pointer " onClick={() => { copyText(item.mobile) }}>

                                                <lord-icon
                                                    src="https://cdn.lordicon.com/dtgwpusw.json"
                                                    trigger="hover"
                                                    stroke="bold"
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}>
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className=" py-2 text-center">
                                        <div className=" flex items-center justify-center">
                                            <span>{item.ID}</span>
                                            <div className="lordiconcopy size-7 cursor-pointer " onClick={() => { copyText(item.ID) }}>

                                                <lord-icon
                                                    src="https://cdn.lordicon.com/dtgwpusw.json"
                                                    trigger="hover"
                                                    stroke="bold"
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}>
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className=" py-2 text-center  ">
                                        <div className=" flex items-center justify-center">
                                            <span>
                                                {item.password}
                                            </span>
                                            <div className="lordiconcopy size-7 cursor-pointer " onClick={() => { copyText(item.password) }}>

                                                <lord-icon
                                                    src="https://cdn.lordicon.com/dtgwpusw.json"
                                                    trigger="hover"
                                                    stroke="bold"
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}>
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="justify-center py-2 text-center">
                                        <span className='cursor-pointer mx-1' onClick={() => { editpassword(item.id) }}><lord-icon
                                            src="https://cdn.lordicon.com/exymduqj.json"
                                            trigger="hover"
                                            stroke="bold"
                                            colors="primary:#121331,secondary:#1b1091"
                                            style={{ "width": "25px", "height": "25px" }}>
                                        </lord-icon></span>
                                        <span className='cursor-pointer mx-1' onClick={() => { deletepassword(item.id) }}><lord-icon
                                            src="https://cdn.lordicon.com/jzinekkv.json"
                                            trigger="hover"
                                            stroke="bold"
                                            colors="primary:#121331,secondary:#1b1091"
                                            style={{ "width": "25px", "height": "25px" }}>
                                        </lord-icon></span>
                                    </td>
                                </tr>
                            })}

                        </tbody>
                    </table>
                    }

                </div>
            </div>
        </>
    )
}

export default Manager


