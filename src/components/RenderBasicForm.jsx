import { useSelector } from "react-redux";
import Input from "./Input";
import MultiSelect from "./MultiSelect";
import TextEditor from "./TextEditor";


const RenderingBasicForm = ({ questions, inputChange, section, subsectionKey,errors}) => {
  const darkMode = useSelector((state) => state.theme);
  // console.log(questions, "render the questions ")

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
      {questions.map((item, idx) => (
        <div
          key={item.id || idx}
          className={`${item.isEditorEnabled ? "col-span-2" : ""}`}>
          {/* Label Section */}
          <div className="flex justify-between items-center mb-2">
            <label className={`${darkMode ? 'text-gray-200' : 'text-gray-700'} block text-sm font-medium`}>
              {item.displayQuestion}
              {/* asterisk for required fields */}
              {!item.canSkip && !item.isLastForm && (
                <span className={`${darkMode ? 'text-gray-200 ml-1' : 'text-gray-700 ml-1'}`}>*</span>
              )}
            </label>

            {item.canSkip && (
              <span className={`${darkMode ? 'text-gray-300 bg-gray-700' : 'text-gray-500 bg-gray-200'} text-xs px-2 py-1 rounded`}>
                Optional
              </span>
            )}
          </div>

          {/* Multi Select Field */}
          {item.isMultiSelect && (
            <MultiSelect
              item={item}
              section={section}
              inputChange={inputChange}
              subsectionKey={subsectionKey}
              darkMode={darkMode} // Pass darkMode to MultiSelect
            />

          )}


          {/* If NOT MultiSelect, show Editor OR Input */}
          {!item.isMultiSelect && item.isEditorEnabled && (
            <TextEditor
              key={item.id}
              item={item}
              section={section}
              inputChange={inputChange}
              subsectionKey={subsectionKey}
              darkMode={darkMode} // Pass darkMode to TextEditor
            />
          )}

          {!item.isMultiSelect && !item.isEditorEnabled && (
            <Input
              item={item}
              inputChange={inputChange}
              darkMode={darkMode} // Pass darkMode to Input
            />
          )}

              {/* ERROR MESSAGE */}
        {errors?.[item.id] && (
          <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
            ⚠ {errors[item.id]}
          </p>
        )}

        </div>
      ))}
    </div>
  );
};

export default RenderingBasicForm;