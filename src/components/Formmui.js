import { Box, TextField, Typography ,Container, Button} from '@mui/material'
import React from 'react'

const Formmui = () => {
  return (
    <Container maxwidth="sm" sx={{mt:4}}>
        <Typography varient='h5'>
           Contact Form
        </Typography>
        <Box sx={{display:'flex',flexDirection:'column',gap:'2'}}>
            <TextField label='Name' variant='outlined'/>
            <br />
            <TextField label='Email' variant='outlined'/>
            <br />
            <TextField label='Message'  multiline rows={4} variant='outlined'/>
            <br />
            <Button variant='contained' color='primary'>Send</Button>
        </Box>
    </Container>
)
}
export default Formmui
