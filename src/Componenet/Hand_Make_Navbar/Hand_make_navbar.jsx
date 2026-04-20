
const Hand_make_navbar = () => {
    const load_data=[
  {
    "id": 1,
    "name": "Home",
    "url_path": "/home"
  },
  {
    "id": 2,
    "name": "About",
    "url_path": "/about"
  },
  {
    "id": 3,
    "name": "Services",
    "url_path": "/services"
  },
  {
    "id": 4,
    "name": "Contact",
    "url_path": "/contact"
  },
  {
    "id": 5,
    "name": "Blog",
    "url_path": "/blog"
  }
]
    return (
        <div>
            <h2>start my hand make navbar section </h2>
            <div>
                <ul className="flex gap-1">
                    {load_data.map(item=><li key={item.id} > <a href={item.url_path}>{item.name}</a> </li>)}
                </ul>
            </div>
            
        </div>
    );
};

export default Hand_make_navbar;