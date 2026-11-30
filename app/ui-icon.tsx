type IconName="menu"|"close"|"external"|"check"|"chevron-down";
const paths:Record<IconName,string>={menu:"M4 6h16M4 12h16M4 18h16",close:"M6 6l12 12M18 6L6 18",external:"M7 17 17 7M7 7h10v10",check:"m5 12 4 4L19 6","chevron-down":"m6 9 6 6 6-6"};
export function UiIcon({name,size=16}:{name:IconName;size?:16|20|22|24}){
 return <svg className="ui-icon" data-icon={name} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[name]}/></svg>;
}
