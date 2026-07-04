import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Heading from '../atoms/Heading';
import Paragraph from '../atoms/Paragraph';
import Chip from '../atoms/Chip';
import SearchBar from '../molecules/SearchBar';
import CourseCard from '../molecules/CourseCard';
import { courses } from '../../data/courses';
import { categories } from '../../constants/navigation';

export default function FeaturedCourses({ limit }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = categories.includes(searchParams.get('category')) ? searchParams.get('category') : 'All';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [favorites, setFavorites] = useState([]);
  const visibleCourses = useMemo(() => courses
    .filter((course) => category === 'All' || course.category === category)
    .filter((course) => `${course.title} ${course.instructor} ${course.category}`.toLowerCase().includes(query.toLowerCase()))
    .slice(0, limit || courses.length), [category, query, limit]);

  const toggleFavorite = (id) => setFavorites((items) => (items.includes(id) ? items.filter((item) => item !== id) : [...items, id]));
  const selectCategory = (item) => {
    setCategory(item);
    if (item === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: item });
    }
  };

  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <Heading>Featured Courses</Heading>
          <Paragraph className="mt-4">Search practical learning paths by topic, instructor, skill level, rating, and career goal.</Paragraph>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_auto]">
          <SearchBar value={query} onChange={setQuery} />
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => <Chip key={item} active={category === item} onClick={() => selectCategory(item)}>{item}</Chip>)}
          </div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.map((course) => <CourseCard key={course.id} course={course} isFavorite={favorites.includes(course.id)} onFavorite={toggleFavorite} />)}
        </div>
      </div>
    </section>
  );
}
