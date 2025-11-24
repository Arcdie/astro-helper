import { join } from 'src/libs/helper.lib';

interface ILayoutProps {
  page: string;
  children: React.ReactNode;
}

const Layout = ({ children, page }: ILayoutProps) => {
  return (
    <div className={join('page', page)}>
      <div className='content-wrapper'>
        <div className='content'>{children}</div>
      </div>
    </div>
  );
};

export default Layout;
