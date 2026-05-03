import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Cards from './components/Cards'

const App = () => {
  // UserData is a state variable that will hold the data fetched from the API, 
  // and setUserData is a function that will update the UserData state.
  const [UserData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const GetData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
    console.log(response.data)
    setUserData(response.data)
  }

  // useEffect will run only once when the component mounts, and it will call the GetData
  //  function to fetch the data from the API and update the UserData state with the response.
  useEffect(() => {
    GetData()
  }, [index])

  // PrintUserData is a variable that will hold the JSX elements to be rendered.
  let PrintUserData = <h3 className='text-gray-400 text-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading......</h3>
  // If the UserData array has more than 0 elements, we will map through the UserData array
  // and create a JSX element for each item in the array.
  if (UserData.length > 0) {
    PrintUserData = UserData.map((elem,idx) => {
      return (
        <div className='m-4 p-4 rounded-md'>
          <Cards elem={elem} />
          <h2 className='text-lg p-2 width-full font-bold mt-2'>{elem.author}</h2>
        </div>
      )
    })
  }

  return (
    <div className='bg-black overflow-auto h-screen text-white'>
      <div className='flex flex-wrap'>
        {PrintUserData}
      </div>
      <div className='flex justify-center gap-4 mb-4'>
        <button className='bg-amber-500 active:scale-90 w-16 h-8' 
        onClick={()=>{
          if(index>1){
            setUserData([])
            setIndex(index-1)
          }
        }}>
          Prev
          </button>    
          <h4>Page {index}</h4>  
        <button className='bg-amber-500 active:scale-90 w-16 h-8'
        onClick={()=>{
          setUserData([])
          setIndex(index+1)
        }}>
          Next
        </button>
      </div>
    </div>
  )
}

export default App