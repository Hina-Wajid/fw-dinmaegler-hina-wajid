import RegisterUserForm from "../../components/layout/forms/register-user-form";
import SectionGrid from "@/components/ui/section-grid";
import MaskedBanner from "../../components/ui/masked-banner";
export default function RegisterUser() {
    return (
        <>
            <MaskedBanner >
                <h2 className="text-white text-4xl">Opret bruger</h2>
            </MaskedBanner>
            <SectionGrid>
                <h2 className="col-start-5 col-span-4 text-center font-medium text-3xl">Opret bruger hos Din Mægler</h2>
                <RegisterUserForm />
            </SectionGrid>
        </>);
}
