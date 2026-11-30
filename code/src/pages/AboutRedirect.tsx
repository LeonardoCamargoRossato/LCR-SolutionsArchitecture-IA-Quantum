import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
export function AboutRedirect(){
  const navigate=useNavigate()
  useEffect(()=>{navigate('/',{replace:true,state:{scrollSection:'about'}})},[navigate])
  return null
}
