import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
const MovieCard = ({el}) => {
     const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <div className='card'>
        <Modal show={show} onHide={handleClose}>
        <Modal.Header watch now Button>
          <Modal.Title>{el.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body> <p> {el.description}</p>
          <img src={el.image} alt="" />
        </Modal.Body>
        
         
        <Modal.Footer>
                 <Button  variant="secondary" onClick={handleClose}  >
            
          
            watch now
          </Button >
          <Button variant="primary" onClick={handleClose}>
          
            good film
          </Button>
        </Modal.Footer>
      </Modal>
       
        <img onClick={()=>setShow(true)} src={el.image} alt="" />
     
    </div>
  )
}

export default MovieCard