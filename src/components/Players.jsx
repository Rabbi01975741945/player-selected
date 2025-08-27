import React, { useEffect, useState } from 'react'
import Cart from './Cart';
import { BiLabel } from 'react-icons/bi';


const Players = ({balance, setBalance}) => {
    const [players, setPlayers] = useState([]);
   
    const [select, setSelect] = useState([]);
    console.log(select);
    useEffect(() => {
        fetch('data.json')
        .then(res => res.json())
        .then(data => setPlayers(data))
    },[])
    const available = document.getElementById('available');
    const selected = document.getElementById('selected');
    const handleAvailable = () => {
       selected.classList.add('hidden');
       available.classList.remove('hidden');
     
    }
    const handleSelected = () => {
       available.classList.add('hidden');
       selected.classList.remove('hidden');
    }
    const handleAdd = (player) => {
        if(balance < player.price){
            alert('taka nai');
            return;
        }
       if(select.includes(player)){
        alert("Already exits");
        return;
       }
       const newSelect = [...select, player];
       setSelect(newSelect);
       setBalance(balance - player.price);
    }
    const handleDelete = (id) => {
        if(select.includes(select.id)){
            alert('age thekei chilo');
            return;
        }
       const deletedItem = select.filter(item => item.id !== id);
       setSelect(deletedItem);
       const currentPlayer = select.find(item => item.id === id);
       setBalance(balance - currentPlayer.price);
    }
    return (
        <div>
            <div className='flex justify-between mt-5 items-center'>
         <h1 className='text-3xl font-["Poppins"] font-semibold'>Available Players</h1>

                <div>
                    <button onClick={ handleAvailable} className='btn'>Available</button>
                    <button onClick={handleSelected} className='btn'>Selected</button>
                </div>

            </div>
            
               <div id='available' className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-6'>
                 {
                    players.map(data => <Cart handleAdd ={handleAdd} player={data} key={data.id}></Cart>)
                }
               </div>
                
         
            <div id='selected' className='hidden'>
                <h1 className='text-lg font-["Poppins"]'>Selected Player: {select.length}</h1>
                <div>
                    {
                        select.map(data => <div className='border border-purple-500 p-4 rounded-lg my-3' key={data.id}>
                            <h1>Name:{data.name}</h1>
                            <p>Category: {data.category}</p>
                            <p>Age: {data.age}</p>
                            <button onClick={() => handleDelete(data.id)} className='btn'>Delete</button>
                        </div>)
                    }
                </div>
            </div>
        </div>
    )
}

export default Players