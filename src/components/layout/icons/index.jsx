import Image from "next/image";

export function IconHome() {
    return (
        <>
            <img src={"/house_1.png"} alt="home image icon" />
        </>
    );
}
export function IconHomeWithHand() {
    return (
        <>
            <img src={"/house_2.png"} alt="image of home with hand underneath" />
        </>
    );
}
export function IconMapsFlag() {
    return (
        <>
            <img src={"/maps-and-flags_1.png"} alt="icon image of flag like map flag " />
        </>
    );
}
export function IconProperty() {
    return (
        <>
            <img src={"/property_1.png"} alt="image of property and hand underneath" />
        </>
    );
}
export function IconPaperPlane() {
    return (
        <>
            <img src={"/paper-plane-1.png"} alt="message sent icon paper plane" />
        </>
    );
}
export function IconUserLogin() {
    return (
        <>
            {/* <img src={"user-login.png"} alt="user login icon" /> */}
            <Image src="/user-login.png" width="24" height="24" alt="send message" />
        </>
    );
}
export function IconCallPhone() {
    return (
        <>
            <img src={"/call-1.png"} alt="phone receiver icon " />
        </>
    );
}
export function IconCustomerWithHand() {
    return (
        <>
            <img src={"/customer_1.png"} alt="taking care of customer icon " />
        </>
    );
}
export function IconEmail() {
    return (
        <>
            <img src={"/email-icon.png"} alt="email addresse " />
        </>
    );
}
export function IconLinkedin() {
    return (
        <>
            <img src={"/linkedin-icon.png"} alt="linkedIn " />
        </>
    );
}
