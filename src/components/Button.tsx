import type { ComponentPropsWithoutRef } from "react";

/* type ButtonProps = {
  el: "button";
} & ComponentPropsWithoutRef<"button">;

type AnchorProps = {
  el: "anchor";
} & ComponentPropsWithoutRef<"a">;
 */
type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: never;
};

type AnchorProps = ComponentPropsWithoutRef<"a"> & {
  href?: string;
};

//  "props is AnchorProps" tells typescript
// the boolean will only be true if props
// is of type AnchorProps
function isAnchorProps(props: ButtonProps | AnchorProps): props is AnchorProps {
  return "href" in props;
}
export default function Button(props: ButtonProps | AnchorProps) {
  // Won't work when spreading "otherProps"
  /*     const {el, ...otherProps} = props */

  if (isAnchorProps(props)) return <a className="button" {...props}></a>;

  return <button className="button" {...props}></button>;
}
