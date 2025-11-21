import  'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Dropdown from 'react-bootstrap/Dropdown';
import Form from 'react-bootstrap/Form';
function MyNav() {
  return (
    <Navbar expand="lg"data-bs-theme="dark" className="position-relative navbar navbar-expand-lg navbar bg-dark border-bottom border-body">
      <Container className='container-fluid'>
        <Navbar.Brand href="#home"><img src='src\assets\netflix_logo.png'/></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link className='nav-link active' href="#home">Home</Nav.Link>
            <Nav.Link className='nav-link active' href="#">TV Shows</Nav.Link>
            <Nav.Link className='nav-link active' href="#">Movies</Nav.Link>
            <Nav.Link className='nav-link active' href="#">Recently Added</Nav.Link>
            <Nav.Link className='nav-link active' href="#">My List</Nav.Link>
            
          </Nav><Form className="d-flex align-items-center" role="search">
      <Form.Control
        type="search"
        placeholder="Search"
        className="  me-2"
        aria-label="Search"
      />
      
      {/* Icona Search */}
     <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="white" class="bi bi-search"  viewBox="0 0 16 16">
  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg>
      
      {/* Link KIDS */}
      <Nav.Link href="#" className="active text-light mx-3">
        KIDS
       
      </Nav.Link>
 <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                fill="currentColor"
                class="bi bi-bell-fill text-white ms-1"
                viewBox="0 0 16 16"
              >
                <path
                  d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2m.995-14.901a1 1 0 1 0-1.99 0A5 5 0 0 0 3 6c0 1.098-.5 6-2 7h14c-1.5-1-2-5.902-2-7 0-2.42-1.72-4.44-4.005-4.901"
                />
              </svg>
      {/* Icona campanella */}
     
      {/* Avatar */}
      <a>
       
      </a>

      {/* Dropdown profilo */}
      <Dropdown className="ms-2">
        <Dropdown.Toggle
          variant="link"
          id="dropdown-profile"
          className="text-white p-0"
        >
         
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item href="#">Action</Dropdown.Item>
          <Dropdown.Item href="#">Another action</Dropdown.Item>
          <Dropdown.Divider />
          <Dropdown.Item href="#">Something else here</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default MyNav;
