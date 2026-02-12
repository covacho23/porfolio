import '../styles/footer.css'

function Footer() {
    return(
        <footer>
            <p>© {new Date().getFullYear()} <span aria-label="autor" className="name">Sara Covacho Santiago. Todos los derechos reservados.</span></p>
        </footer>

    )

}

export default Footer