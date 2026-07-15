import { useEffect, useState } from 'react';

export const useTypewriter = (strings, speed = 80, pause = 1800) => {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[index % strings.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.substring(0, text.length + 1));
        if (text === current) setTimeout(() => setDeleting(true), pause);
      } else {
        setText(current.substring(0, text.length - 1));
        if (text === '') {
          setDeleting(false);
          setIndex(i => i + 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, index, strings, speed, pause]);

  return text;
};
