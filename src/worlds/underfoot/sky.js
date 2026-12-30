// What happens in the sky at round scores (showStep in src/main.js), painted by the shader of the sky. c: the sky there. p: where, 0 0 is the horizon straight ahead, a phone shows .3 to each side and .5 up. t: seconds, for 8 of them. a: 0 to 1.
// h(vec2) gives a random number. No flashes, nothing red.
export const skyShow = `
  vec3 skyShow(vec3 c,vec2 p,float t,float a){ // soap bubbles
    for(int i=0;i<3;i++){float f=float(i),z=4.5+f*3.5;vec2 g=vec2(p.x+sin(t*.5+f*2.+p.y*4.)*.015,p.y-t*(.1-f*.022)+.6)*z,q=floor(g);float n=h(q+f*13.);if(n<.42||q.y>z*.56)continue;vec2 v=fract(g)-.5-(vec2(h(q+3.),h(q+7.))-.5)*.3;float R=.16+.16*n,r=length(v);if(r>R)continue;float e1=r/R;
      vec3 w=.75+.5*cos(6.283*(e1*.7+v.y*1.2+n+t*.12+vec3(0.,.33,.6)));w.r=min(w.r,w.g*.5+w.b*.6);
      c=mix(c,w*1.25,(pow(e1,5.)*.75+.07)*smoothstep(1.,.96,e1)*a);c=mix(c,vec3(1.7),smoothstep(.2,.05,length((v/R-vec2(-.38,.42))*vec2(1.,1.6)))*.85*a);}
    return c;}
`;
