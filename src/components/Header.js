import { Badge, Divider, IconButton, Toolbar, Typography } from '@mui/material'
import React from 'react'
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import TemporaryDrawer from './Drawer';
function Header() {
  return (
   <>
       <Toolbar>
        <IconButton color='inherit'>
            <TemporaryDrawer/>
        </IconButton>
        <Typography  sx={{flexGrow:1}}variant='h6'>MUI Blogs</Typography>
        <IconButton color='inherit'>
        <Badge badgeContent={4} color='error'>
               <NotificationsIcon/> 
        </Badge>
       </IconButton>
       <IconButton color='inherit'>
            <AccountCircleIcon/>
       </IconButton>
       </Toolbar>
       <Divider />
        <Toolbar sx={{fontSize:20,justifyContent:'center'}}>Express your thoughts as blog here in MUI blog</Toolbar>
        
    </>
  )
}
export default Header