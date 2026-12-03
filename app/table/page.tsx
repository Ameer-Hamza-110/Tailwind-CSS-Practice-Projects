import React from 'react'

const Table = () => {

  const members = [
    {
      name: "Alex Morgan",
      email: "alex@forma.co",
      role: "Product Designer",
      status: "Active",
      joined: new Date(Date.now())
    },
    {
      name: "Samira Khan",
      email: "samira@forma.co",
      role: "Frontend Engineer",
      status: "Active",
      joined: new Date(Date.now() - 86400000 * 2)
    },
    {
      name: "Marcus Vance",
      email: "marcus@forma.co",
      role: "Product Manager",
      status: "Invited",
      joined: new Date(Date.now() - 86400000 * 5)
    },
    {
      name: "Elena Rostova",
      email: "elena@forma.co",
      role: "UX Researcher",
      status: "Active",
      joined: new Date(Date.now() - 86400000 * 12)
    },
    {
      name: "David Chen",
      email: "david@forma.co",
      role: "Backend Developer",
      status: "Invited",
      joined: new Date(Date.now() - 86400000 * 30)
    },
    {
      name: "Priya Patel",
      email: "priya@forma.co",
      role: "Design Systems Lead",
      status: "Invited",
      joined: new Date(Date.now() - 86400000 * 1)
    }
  ]
  return (
    <main className='flex items-center justify-center bg-[#F7F5F2] min-h-screen px-4 py-12'>
      <div className='py-4 flex flex-col gap-2 bg-white border border-stone-200 rounded-lg max-w-3xl w-full'>
        <div className='px-6 py-4 flex flex-col gap-2'>
          <h1 className='text-[#292524] font-semibold text-2xl'>Team members</h1>
          <p className='text-[rgb(120,113,108)]'>6 members in your workspace</p>
        </div>
        <div className='overflow-x-auto'>
          <table className='w-full border text-left border-collapse whitespace-nowrap'>
            <thead className='bg-[#F7F5F2] text-[#78716C] border-b border-stone-200 font-medium text-[12px]'>
              <tr className='hover:bg-stone-50 transition-colors'>
                <th className='px-4 p-3 w-24'>Member</th>
                <th className='px-4 p-3 w-24'>Role</th>
                <th className='px-4 p-3 w-24'>Status</th>
                <th className='px-4 p-3 w-24'>Joined</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-stone-200 bg-white text-stone-700'>
              {
                members.map((member, index) => (
                  <tr key={index} className='border-b border-stone-200'>
                    <td className='p-3 px-4 text-[14px] text-[#292524] font-medium'>
                      <span className='font-semibold'>{member.name}</span> <br />
                      <span className='text-[12px] text-[#78716C]'>{member.email}</span>
                    </td>
                    <td className='p-3 text-[14px] text-[#57534E] font-medium'>{member.role}</td>

                    <td className='p-3 text-[14px] font-medium'>
                      <span className={`${member.status === 'Active' ? 'text-[#6D4C66]' : 'text-[#57534E]'} ${member.status === 'Active' ? ' bg-[#F3EDF2]' : ' bg-[#F5F5F4]'}  px-2 py-1 rounded-full text-[12px] font-medium`}>{member.status}</span>

                    </td>

                    <td className='p-3 text-[14px] text-[#57534E] font-medium'>{member.joined.toDateString()}</td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
        <p className='px-4 py-3 text-[12px] text-[#78716C] '>Showing 1–6 of 6 members.</p>
      </div>
    </main>
  )
}

export default Table
