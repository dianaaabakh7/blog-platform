import { CommentForm } from './components/CommentForm';

function App() {
  const handleAdded = (comment: any) => {
    console.log('Новый комментарий:', comment);
    alert('Ура! Комментарий отправлен (пока в консоль)');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Блог-платформа</h1>
      <p>Добро пожаловать в учебный проект!</p>
      <hr />
      <h3>Оставить комментарий к посту:</h3>
      {/* Вызываем нашу форму */}
      <CommentForm postId="1" onCommentAdded={handleAdded} />
    </div>
  );
}

export default App;