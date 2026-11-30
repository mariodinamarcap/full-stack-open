const Notification = ({ message }) => {
    if (message === null) {
        return null
    }

    return (
        <div className="felicitacion">
            {message}
        </div>
    )
}

export default Notification