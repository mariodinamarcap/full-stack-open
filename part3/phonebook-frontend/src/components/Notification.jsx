const Notification = ({ message, tipo }) => {
    if (message === null) {
        return null
    }

    return (
        <div className={tipo}>
            {message}
        </div>
    )
}

export default Notification