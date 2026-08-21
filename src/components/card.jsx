import { Bookmark } from 'lucide-react'
function Card(props) {

  console.log(props);
  return (
    <div className='parent'>
      <div className='card'>
        <h1></h1>
        <h2></h2>
        <div className='top'>
          <img src={props.logo} />
          <button>
            SAVE
            <Bookmark size={12} />
          </button>

        </div>

        <div className='center'>
          <h1>{props.company} <span>5 days ago </span></h1>
          <h2> Senior UI/UX Designer</h2>
          <div>
            <h4>{props.jobType}</h4>
            <h4> {props.post}</h4>
          </div>
        </div>

        <div className='bottom'>
          <div>

            <h3>{props.pay}</h3>
            <p>Sawantwadi</p>

          </div>
        </div>
      </div>
    </div>

  );
}

export default Card;