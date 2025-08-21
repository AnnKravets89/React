import './SecondBranchC.css';
import SecondBranchC from "./SecondBranchC.tsx";

const SecondBranchB = () => {
    return (
        <div className={'buttons'}>
            <SecondBranchC/>
        </div>
    );
};

export default SecondBranchB;
