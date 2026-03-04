import './AddVolumeButton.css'

function AddVolumeButton({ onAdd }) {
    return (
        <button className='addVolumeButton' onClick={onAdd}>
            <h2 className='moreBorder'>
            Add volume
            </h2>
        </button>
    )
}

export default AddVolumeButton;