import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import { Component } from 'react';

class FRow extends Component {
  state = {
    MoviesF: []
  }

  getFirst = () => {
    const URL = 'https://www.omdbapi.com/?i=tt3896198&apikey=63770c50&s=Mission%20Impossible';
    fetch(URL)
      .then(res => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("Errore nel caricamento dei Mission");
        }
      })
      .then(f => {
        const movies = f.Search.map(movie => ({
          title: movie.Title,
          id: movie.imdbID,
          img: movie.Poster
        }));
        this.setState({ MoviesF: movies });
      })
      .catch(err => console.log(err));
  }

  componentDidMount() {
    this.getFirst();
  }

  render() {
    return (
      <Container fluid className="text-white pt-4 bg-dark">
        <h1 className='pb-3 text-center text-lg-start'>Mission Impossible Movies:</h1>
        <Row className=' overflow-x-auto flex-lg-nowrap justify-content-center '>
          {this.state.MoviesF.map(movie => (
            <Col className=' col  col-12  col-md-4 col-lg-2 me-2 text-center' key={movie.id} >
                <img
                  src={movie.img}
                  alt={movie.title}
                  style={{ height: '200px',width:'150px', borderRadius: '5px', marginBottom: '20px' }}
                />
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}

export default FRow;