import './AddVolumeButton.css'

function VolumeText({ volume}) {
    return (
        <div className='align'>
       <h1>
        {volume}%
       </h1>
    </div>
    )
}

export default VolumeText;