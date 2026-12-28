import "./action-button.style.css"

export function ActionButton({children, ...rest}) {

    return (
        <button {...rest} className="action-button">
            {children}
        </button>
    )
}