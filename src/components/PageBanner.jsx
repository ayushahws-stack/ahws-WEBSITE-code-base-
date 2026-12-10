import { Link } from 'react-router-dom'
import './PageBanner.css'

export default function PageBanner({ title, image = "./new images/School/Campus/624A2934.jpg", fallback = "./WEBSITE GALLERY/other images/AHWS.png", imagePosition = "center 20%", imageFit = "cover" }) {
  const isContain = imageFit === "contain";
  return (
    <div className="page-banner-slash">
      <div
        className={`pbs-bg-image ${isContain ? 'pbs-bg-contain' : ''}`}
        style={isContain ? undefined : {
          backgroundImage: `url("${image}"), url("${fallback}")`,
          backgroundPosition: imagePosition,
        }}
      >
        {isContain && (
          <>
            <div
              className="pbs-bg-blur"
              style={{ backgroundImage: `url("${image}"), url("${fallback}")` }}
              aria-hidden="true"
            />
            <div
              className="pbs-bg-sharp"
              style={{ backgroundImage: `url("${image}")` }}
              aria-hidden="true"
            />
          </>
        )}
      </div>
      <div className="pbs-content container">
        <div className="pbs-text">
          <h1>{title}</h1>
          <p className="breadcrumb-nav">
            <Link to="/">Home</Link> / <span>{title}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
