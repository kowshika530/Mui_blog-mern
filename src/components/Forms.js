import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Container, Form } from 'react-bootstrap';
const Form_bootstrap = () => 
    {
  return (
        <Container className='mt-4' style={{maxwidth:'500px'}}>
            <h3>Registration  Form</h3>
            <Form style={{maxWidth:'500px'}}>
                <Form.Group className='mb-3'>
                    <Form.Label>Name</Form.Label>
                    <Form.Control type='text' placeholder='Enter your name'></Form.Control>
                </Form.Group>
                <Form.Group className='mb-3'>
                    <Form.Label>Mobile Number</Form.Label>
                    <Form.Control type='text' placeholder='Enter your mobile number'></Form.Control>
                </Form.Group>
                <Form.Group className='mb-3'>
                    <Form.Label>Email</Form.Label>
                    <Form.Control type='text' placeholder='Enter your email'></Form.Control>
                </Form.Group>
                <Form.Group className='mb-3'>
                    <Form.Label>Address</Form.Label>
                    <Form.Control type='text' placeholder='Enter your address' as="textarea" rows={4}></Form.Control>
                </Form.Group>
                <Form.Group className='mb-3'>
                    <Form.Label>Alternat Email</Form.Label>
                    <Form.Control type='text' placeholder='Enter your Email'></Form.Control>
                </Form.Group>
                <Button variant='primary' type='submit'>Submit</Button>
            </Form>
        </Container>
  )
}
export default Form_bootstrap