type Props = {
  username: string;
};

export const Greeting = ({ username }: Props) => {
  return <h2>Hola, {username}! 🎉</h2>;
};
