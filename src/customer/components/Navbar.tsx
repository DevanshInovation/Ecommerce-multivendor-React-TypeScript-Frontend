import React from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import { IconButton } from '@mui/material';

const Navbar = () => {
  return (
    <div>
        <div>
            <div>
                <div>
                    <IconButton>
                        <MenuIcon />
                    </IconButton>
                    <h1 className='logo cursor-pointer text-lg md:text-2xl text-[00927c]'>
                        ShopWave Fusion
                    </h1>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar