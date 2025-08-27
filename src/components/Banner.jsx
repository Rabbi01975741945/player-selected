import banner from '../assets/banner-main.png'
const Banner = ({handleMoney}) => {
  return (
    <div className="h-[calc(100vh-103px)] flex justify-center mt-4 rounded-2xl bg-linear-65 from-purple-500/10 to-pink-500/40">
       
        <div className='text-center font-["Poppins"]'>
             <img className='w-50 h-50 mt-10 mx-auto' src={banner} />
            <h1 className='text-4xl font-bold '>Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className='text-lg tracking-[1px]'>Beyond Boundaries Beyond Limits</p>
            <button onClick={handleMoney} className='btn mt-6'>Claim Free Credit</button>
        </div>

    </div>
  )
}

export default Banner