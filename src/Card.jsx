import Image from './assets/download.jpg'

function Card() {
    return(
        <div className='Card'>
            <img src={Image} alt="profile picture"/>
            <h1>BABA TILLU</h1>
            <p>BTech from kanpor</p>
        </div>
    );
}

export default Card