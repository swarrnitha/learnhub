import { Link } from 'react-router-dom';
import Button from '../components/atoms/Button';
import Heading from '../components/atoms/Heading';
import Paragraph from '../components/atoms/Paragraph';

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center px-4 text-center">
      <div>
        <p className="text-8xl font-extrabold text-ocean">404</p>
        <Heading as="h1" className="mt-4">Page Not Found</Heading>
        <Paragraph className="mx-auto mt-4 max-w-xl">The page you requested does not exist or has moved. Return home to keep learning.</Paragraph>
        <Link to="/"><Button className="mt-8">Go Home</Button></Link>
      </div>
    </section>
  );
}
