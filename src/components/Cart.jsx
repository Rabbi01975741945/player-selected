import React from 'react'

const Cart = ({player, handleAdd }) => {
    const { category, name, player_image, age, price } = player;
    const priceFmt = new Intl.NumberFormat("en-US", {
style: "currency",
currency: "USD",
maximumFractionDigits: 0,
}).format(price);
const Add = () => {
    console.log('click');
}
  return (
    <div>
        <article className="max-w-full w-full bg-white dark:bg-slate-900 rounded-2xl shadow-lg overflow-hidden ring-1 ring-slate-200 dark:ring-slate-700">
<div className="relative">
<img
src={player_image}
alt={`${name} — ${category}`}
className="w-full h-56 object-cover object-center"
/>
<div className="absolute top-3 left-3">
<span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-100 backdrop-blur">
{category}
</span>
</div>
<div className="absolute top-3 right-3">
<span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
{priceFmt}
</span>
</div>
</div>


<div className="p-5 space-y-3">
<div className="flex items-start justify-between">
<div>
<h3 className="text-lg font-semibold leading-tight text-slate-900 dark:text-slate-100">
{name}
</h3>
<p className="text-sm text-slate-500 dark:text-slate-400">Age • {age}</p>
</div>
<button
aria-label={`Save ${name}`}
className="ml-4 inline-flex items-center justify-center h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
>
<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-500" viewBox="0 0 20 20" fill="currentColor">
<path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 18.657 3.172 11.83a4 4 0 010-5.657z" />
</svg>
</button>
</div>
<p className="text-sm text-slate-600 dark:text-slate-300">
World-class batsman known for elegant technique and match-winning innings. Use this area to show a short bio, recent form, or role details.
</p>
<div className="flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="text-xs text-slate-500 dark:text-slate-400">
<div>Matches</div>
<div className="font-semibold text-slate-900 dark:text-slate-100">123</div>
</div>
<div className="text-xs text-slate-500 dark:text-slate-400">
<div>Runs</div>
<div className="font-semibold text-slate-900 dark:text-slate-100">8,765</div>
</div>
</div>
<div>
<button onClick={() => handleAdd(player)} className="inline-flex items-center z-10 gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-sm font-medium shadow-md hover:scale-[1.02] active:scale-100 transition-transform">
Add To Cart
<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
</svg>
</button>
{/* <button onClick={handleAdd} className='btn'>Add To Cart</button> */}
</div>
</div>
</div>
<div className="px-5 pb-5">
<div className="text-xs text-slate-500 dark:text-slate-400">ID: {player.id} • Designed with Tailwind CSS</div>
</div>
</article>
    </div>
  )
}

export default Cart