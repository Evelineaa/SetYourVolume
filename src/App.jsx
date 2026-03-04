import './App.css'
import AddVolumeButton from "./components/AddVolumeButton";
import VolumeText from "./components/VolumeText";
import VolumePlus from "./assets/VolumeLogo.png";
import VolumeDown from "./assets/VolumeDownLogo.png";
import VolumeMinus from "./assets/VolumeMinusLogo.png";
import { useState } from 'react';


function App() {
  const [volume, setVolume] = useState(0);
  const [spawnedImage, SetSpawnedImage] = useState([]);

  const volumeImages = [VolumePlus, VolumeMinus, VolumeDown];

  const handleStart = () => {
  let count = 0;

  const interval = setInterval(() => {
    if (count >= 10) {
      clearInterval(interval);
      return;
    }

  const randomImage =
  volumeImages[Math.floor(Math.random() * volumeImages.length)];

  const id = Date.now() + Math.random();
  
  const randomTop =  Math.random() * (window.innerHeight - 100);
  const randomLeft = Math.random() * (window.innerWidth - 100);

  const newVolumeImage = {
    id,
    src: randomImage,
    top: randomTop,
    left: randomLeft
  }

  SetSpawnedImage(prev => [...prev, newVolumeImage]);

  setTimeout(() => {
  SetSpawnedImage(prev =>
    prev.filter(img => img.id !== id)
  );
 }, 1000);

 count++;
}, 1000);
};

const handleVolumeClick = (src, id) => {
  if(src === VolumePlus) {
    setVolume(v => v + 1);
  } else if (src === VolumeMinus) {
    setVolume(v => Math.max(0, v - 10)); 
  } else if (src === VolumeDown) {
    setVolume(0);
  }
    SetSpawnedImage(prev => prev.filter(img => img.id !== id));
}


  return (
    <>
    <div className='appContainer'>
      <div className='alignButton'>
      <VolumeText volume={volume}/>
      <AddVolumeButton onAdd={handleStart}/>
      </div>

      {spawnedImage.map( img => (
      <img
        key={img.id}
        src={img.src}
        alt="Random"
        className='spawnedVolumeImage'
        style={{
        top: img.top + "px",
        left: img.left + "px"
        }}
        onClick={() => handleVolumeClick(img.src, img.id)}
        >
        </img>
      ))}
    </div>
    </>
  )
}

export default App
