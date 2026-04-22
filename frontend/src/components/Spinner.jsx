const Spinner = () => {
    return <div style={styles.spinner}></div>
}

const styles = {
    spinner: {
        width: "20px",
        height: "20px",
        border: "3px solid #ccc",
        borderTop: "3px solid black",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
    }
}

export default Spinner