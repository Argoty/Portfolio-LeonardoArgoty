import { FiSun, FiMoon } from 'react-icons/fi';

// eslint-disable-next-line react/prop-types -- ningún componente del proyecto usa PropTypes
const ThemeToggle = ({ theme, onToggle }) => {
    const label = theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'
    return (
        <button onClick={onToggle} aria-label={label} title={label} className='focus:outline-none hover:text-blue-400 transition-colors text-lg'>
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
    )
}

export default ThemeToggle
