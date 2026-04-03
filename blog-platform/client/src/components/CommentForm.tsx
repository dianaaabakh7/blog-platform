import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

interface Props {
    postId: string;
    onCommentAdded: (comment: any) => void;
}

export function CommentForm({ postId, onCommentAdded }: Props) {
    const { user } = useAuth();
    const [text, setText] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!text.trim()) {
            setError('Комментарий не может быть пустым');
            return;
        }
        if (text.length > 500) {
            setError('Максимальная длина — 500 символов');
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch(`/api/comments/${postId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user?.token}`,
                },
                body: JSON.stringify({ text }),
            });

            if (!response.ok) throw new Error('Ошибка сервера');

            const newComment = await response.json();
            onCommentAdded(newComment);
            setText('');
        } catch (err) {
            setError('Не удалось отправить комментарий');
        } finally {
            setIsLoading(false);
        }
    };

    if (!user) {
        return <p>Войдите, чтобы оставить комментарий</p>;
    }

    return (
        <form onSubmit={handleSubmit} data-testid='comment-form'>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder='Напишите комментарий...'
                aria-label='Текст комментария'
                maxLength={500}
            />
            {error && <p role='alert'>{error}</p>}
            <button type='submit' disabled={isLoading}>
                {isLoading ? 'Отправка...' : 'Отправить'}
            </button>
        </form>
    );
}