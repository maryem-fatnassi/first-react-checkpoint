import Card from 'react-bootstrap/Card';

function Cards({img,title,text,link}) {
  return (
    <Card style={{ width: '18rem' , margin:'0 25px'}}>
      <Card.Img variant="top" src={img} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>
          {text}
        </Card.Text>
      </Card.Body>
      <Card.Body>
        <Card.Link href="#">{link}</Card.Link>
      </Card.Body>
    </Card>
  );
}

export default Cards;