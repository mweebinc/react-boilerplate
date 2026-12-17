import React from "react";
import InputFactoryComponent from "./InputFactory";
import {findObjectUseCase, saveObjectUseCase} from "../../usecases/object";
import {saveFileUseCase, saveImageUseCase} from "../../usecases/file";
import Context from "../../AppContext";

const defaultProps = {};

function InputFactory({type, _type, field, object, onChange, onProps, ...props}) {
    const context = React.useContext(Context);
    if (typeof onProps === "function") {
        props = onProps(props, object, field) || props;
    }

    switch (_type || type) {
        default:
            return (
                <InputFactoryComponent
                    type={type}
                    _type={_type}
                    field={field}
                    object={object}
                    schemas={context.schemas}
                    onChange={onChange}
                    findObject={findObjectUseCase()}
                    saveObject={saveObjectUseCase()}
                    saveImage={saveImageUseCase()}
                    saveFile={saveFileUseCase()} 
                    {...props}
                />
            );
    }
}

InputFactory.defaultProps = defaultProps;
export default InputFactory;
