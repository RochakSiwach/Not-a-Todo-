import Emoji from '../../assets/LE.png';
import './NoTask.css'

const NoTask = () => {
  return (
    <div className='no-task'>
        <h1 className='no-task-heading'>No tasks yet </h1> 
        
        <p>"Even your procrastination is unemployed" </p>
        <img src={Emoji} alt="Laughing Emoji" />
    </div>
  )
}

export default NoTask