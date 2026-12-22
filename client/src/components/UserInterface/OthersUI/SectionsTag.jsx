import './OtherUI.css'

function SectionTag(props){

  return(
   <span className={`${(props.isDanger == true)? "section-tag-danger":"section-tag-safe"}`}>{props.children}</span>
  );
}
export default SectionTag;