import React from 'react'

const Form = () => {
    return (
        <main className='flex items-center justify-center bg-[#F7F5F2] min-h-screen px-4 py-12'>
            <form className='px-6 py-4 flex flex-col gap-2 bg-white border border-stone-200 rounded-lg max-w-2xl w-full'>
                <h1 className='text-[#292524] font-semibold text-2xl'>Add a team member</h1>
                <p className='text-[#78716C]'>All fields are required except bio.</p>

                <div className='flex flex-col gap-2 py-2'>
                    <label className='text-[#292524] font-medium text-sm'>Full name</label>
                    <input type="text" placeholder='e.g. Alex Morgan' className='border border-stone-200 placeholder:text-sm placeholder:text-[#78716C] text-[#292524] p-2 px-4 focus:outline-none focus:ring-2 ring-[#6D4C66] rounded-md' />
                </div>
                <div className='flex flex-col gap-2 py-2'>
                    <label className='text-[#292524] font-medium text-sm'>Email</label>
                    <input type="email" placeholder='e.g. alex.morgan@example.com' className='border border-stone-200 placeholder:text-[#78716C] placeholder:text-sm text-[#292524] p-2 px-4 focus:outline-none focus:ring-2 ring-[#6D4C66] rounded-md' />
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                    <div className='flex flex-col gap-2 py-2'>
                        <label className='text-[#292524] font-medium text-sm'>Role</label>
                        <div className='relative'>
                            <select name="role" defaultValue="Product Designer" id="role" className=' w-full border border-stone-200 text-sm  placeholder:text-[#78716C] text-[#292524] py-2.5 pl-4 pr-10 appearance-none focus:outline-none focus:ring-2 ring-[#6D4C66] rounded-md' >
                                <option value="Product Designer">Product Designer</option>
                                <option value="Frontend Developer">Frontend Developer</option>
                                <option value="Backend Developer">Backend Developer</option>
                            </select>

                            <svg
                                className="w-4 h-4 text-[#78716C] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    <div className='flex flex-col gap-2 py-2'>
                        <label className='text-[#292524] font-medium text-sm'>Department</label>
                        <div className='relative'>
                            <select
                                name="department"
                                defaultValue="Design"
                                id="department"
                                className="w-full appearance-none bg-white border border-stone-200 text-[#292524] text-sm py-2.5 pl-4 pr-10 focus:outline-none focus:ring-2 ring-[#6D4C66] rounded-md"
                            >
                                <option value="Design">Product Design</option>
                                <option value="Engineering">Engineering</option>
                                <option value="Marketing">Marketing</option>
                            </select>

                            <svg
                                className="w-4 h-4 text-[#78716C] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col gap-2 py-2'>
                    <label className='text-[#292524] font-medium text-sm'>Bio (optional)</label>
                    <textarea placeholder='Tell us a little about your teammate…' className='border border-stone-200 placeholder:text-[#78716C] placeholder:text-sm text-[#292524] p-2 px-4 focus:outline-none focus:ring-2 ring-[#6D4C66] rounded-md' />
                </div>

                <p className='text-[12px] text-[#78716C]  pb-4 border-b border-stone-200 mb-2'>Keep it short. 240 characters max.</p>

                <div className='flex flex-col-reverse md:flex-row gap-2 py-2 md:justify-end items-center'>
                    <button className='border text-[#57534E] py-2 px-8 rounded-md border-[#E7E5E4] w-full md:w-auto'>Cancel</button>
                    <button className='bg-[#6D4C66] text-white py-2 px-6 rounded-md w-full md:w-auto'>Add member</button>
                </div>
            </form>

        </main>
    )
}

export default Form
