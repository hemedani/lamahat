
/* eslint-disable */

  
    export type userInp = {
      
      
    }


    export type userSchema = {
_id?: string;
email?: string;
displayName?: string;
passwordHash?: string;
passwordSalt?: string;
passwordIterations?: number;
lastLoginAt?: Date;
role: ("user" | "author" | "admin" );
status: ("active" | "suspended" | "deleted" );
createdAt?: Date;
updatedAt?: Date;
};
;


    export type categoryInp = {
      
      posts?: number | blogPostInp
    }


    export type categorySchema = {
_id?: string;
slug: string;
name: {
fa?: string;
en?: string;
ar?: string;
};
description?: {
fa?: string;
en?: string;
ar?: string;
};
createdAt?: Date;
updatedAt?: Date;
posts: {
_id?: string;
slug: string;
selected_language: ("en" | "fa" | "ar" );
status: ("draft" | "published" );
title: {
fa?: string;
en?: string;
ar?: string;
};
summary?: {
fa?: string;
en?: string;
ar?: string;
};
body: {
fa?: string;
en?: string;
ar?: string;
};
coverImage?: string;
publishedAt?: string;
heroLocales?: ("en" | "fa" | "ar" )[];
createdAt?: Date;
updatedAt?: Date;
}[];
};
;


    export type tagInp = {
      
      posts?: number | blogPostInp
    }


    export type tagSchema = {
_id?: string;
slug: string;
name: string;
color?: string;
icon?: string;
createdAt?: Date;
updatedAt?: Date;
posts: {
_id?: string;
slug: string;
selected_language: ("en" | "fa" | "ar" );
status: ("draft" | "published" );
title: {
fa?: string;
en?: string;
ar?: string;
};
summary?: {
fa?: string;
en?: string;
ar?: string;
};
body: {
fa?: string;
en?: string;
ar?: string;
};
coverImage?: string;
publishedAt?: string;
heroLocales?: ("en" | "fa" | "ar" )[];
createdAt?: Date;
updatedAt?: Date;
}[];
};
;


    export type blogPostInp = {
      category?: number | categoryInp
tags?: number | tagInp
      
    }


    export type blogPostSchema = {
_id?: string;
slug: string;
selected_language: ("en" | "fa" | "ar" );
status: ("draft" | "published" );
title: {
fa?: string;
en?: string;
ar?: string;
};
summary?: {
fa?: string;
en?: string;
ar?: string;
};
body: {
fa?: string;
en?: string;
ar?: string;
};
coverImage?: string;
publishedAt?: string;
heroLocales?: ("en" | "fa" | "ar" )[];
createdAt?: Date;
updatedAt?: Date;
category?: {
_id?: string;
slug: string;
name: {
fa?: string;
en?: string;
ar?: string;
};
description?: {
fa?: string;
en?: string;
ar?: string;
};
};
tags?: {
_id?: string;
slug: string;
name: string;
color?: string;
icon?: string;
}[];
};
;


    export type donationLinkInp = {
      
      
    }


    export type donationLinkSchema = {
_id?: string;
key: string;
provider?: string;
url: string;
amountOptions?: number[];
title: {
fa?: string;
en?: string;
ar?: string;
};
description: {
fa?: string;
en?: string;
ar?: string;
};
ctaLabel?: {
fa?: string;
en?: string;
ar?: string;
};
visible: boolean;
active: boolean;
order: number;
createdAt?: Date;
updatedAt?: Date;
};
;


    export type ReqType = {

  
        main: {

      
        user: {

      
            createFirstAdmin: {
set: {
email: string;
password: string;
displayName?: string;
};
get?: {
token?: (0 | 1 );
user?: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};

          
            register: {
set: {
email: string;
password: string;
displayName?: string;
};
get?: {
token?: (0 | 1 );
user?: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};

          
            login: {
set: {
email: string;
password: string;
};
get?: {
token?: (0 | 1 );
user?: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};

          
            getMe: {
set: {
};
get: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            get: {
set: {
_id: string;
};
get?: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            gets: {
set: {
page?: number;
limit?: number;
skip?: number;
search?: string;
role?: ("user" | "author" | "admin" );
status?: ("active" | "suspended" | "deleted" );
};
get: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            count: {
set: {
search?: string;
role?: ("user" | "author" | "admin" );
status?: ("active" | "suspended" | "deleted" );
};
};

          
            create: {
set: {
email: string;
password: string;
displayName?: string;
role?: ("user" | "author" | "admin" );
};
get?: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            update: {
set: {
_id: string;
displayName?: string;
role?: ("user" | "author" | "admin" );
status?: ("active" | "suspended" | "deleted" );
};
get?: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            setPassword: {
set: {
_id: string;
password: string;
};
get?: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            changePassword: {
set: {
currentPassword: string;
newPassword: string;
};
get?: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            remove: {
set: {
_id: string;
};
get?: {
_id?: (0 | 1 );
email?: (0 | 1 );
displayName?: (0 | 1 );
passwordHash?: (0 | 1 );
passwordSalt?: (0 | 1 );
passwordIterations?: (0 | 1 );
lastLoginAt?: (0 | 1 );
role?: (0 | 1 );
status?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
          }

        
        category: {

      
            add: {
set: {
name: {
fa?: string;
en?: string;
ar?: string;
};
description?: {
fa?: string;
en?: string;
ar?: string;
};
slug?: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};

          
            get: {
set: {
_id: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
};
};
};
};

          
            gets: {
set: {
page?: number;
limit?: number;
skip?: number;
search?: string;
sortBy?: ("createdAt" | "updatedAt" | "name" | "_id" );
sortOrder?: ("asc" | "desc" );
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
};
};
};
};

          
            update: {
set: {
_id: string;
name?: {
fa?: string;
en?: string;
ar?: string;
};
description?: {
fa?: string;
en?: string;
ar?: string;
};
slug?: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};

          
            remove: {
set: {
_id: string;
hardCascade?: boolean;
};
};

          
            count: {
set: {
search?: string;
};
};

          
          }

        
        tag: {

      
            add: {
set: {
name: string;
color?: string;
icon?: string;
slug?: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};

          
            get: {
set: {
_id: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
};
};
};
};

          
            gets: {
set: {
page?: number;
limit?: number;
skip?: number;
search?: string;
sortBy?: ("createdAt" | "updatedAt" | "name" | "_id" );
sortOrder?: ("asc" | "desc" );
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
};
};
};
};

          
            update: {
set: {
_id: string;
name?: string;
color?: string;
icon?: string;
slug?: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};

          
            remove: {
set: {
_id: string;
hardCascade?: boolean;
};
};

          
            count: {
set: {
search?: string;
};
};

          
          }

        
        blogPost: {

      
            add: {
set: {
slug?: string;
selected_language?: ("en" | "fa" | "ar" );
status?: ("draft" | "published" );
title: {
fa?: string;
en?: string;
ar?: string;
};
summary?: {
fa?: string;
en?: string;
ar?: string;
};
body: {
fa?: string;
en?: string;
ar?: string;
};
coverImage?: string;
publishedAt?: string;
categoryId?: string;
tagIds?: string[];
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};
};

          
            get: {
set: {
_id: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};
};

          
            getBySlug: {
set: {
slug: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};
};

          
            getHero: {
set: {
locale: ("en" | "fa" | "ar" );
fallback?: boolean;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};
};

          
            gets: {
set: {
page?: number;
limit?: number;
skip?: number;
search?: string;
status?: ("draft" | "published" | "all" );
categoryId?: string;
tagIds?: string[];
selected_language?: ("en" | "fa" | "ar" );
heroLocale?: ("en" | "fa" | "ar" );
sortBy?: ("createdAt" | "updatedAt" | "publishedAt" | "relevance" );
sortOrder?: ("asc" | "desc" );
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};
};

          
            update: {
set: {
_id: string;
slug?: string;
selected_language?: ("en" | "fa" | "ar" );
status?: ("draft" | "published" );
title?: {
fa?: string;
en?: string;
ar?: string;
};
summary?: {
fa?: string;
en?: string;
ar?: string;
};
body?: {
fa?: string;
en?: string;
ar?: string;
};
coverImage?: string;
publishedAt?: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};
};

          
            updateRelations: {
set: {
_id: string;
categoryId?: string;
removeCategory?: boolean;
tagIds?: string[];
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};
};

          
            publish: {
set: {
_id: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
};
};
};

          
            unpublish: {
set: {
_id: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
};
};
};

          
            setHero: {
set: {
locale: ("en" | "fa" | "ar" );
blogPostId?: string;
};
get: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
category?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
description?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
tags?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
name?: (0 | 1 );
color?: (0 | 1 );
icon?: (0 | 1 );
posts?: {
_id?: (0 | 1 );
slug?: (0 | 1 );
selected_language?: (0 | 1 );
status?: (0 | 1 );
title?: (0 | 1 );
summary?: (0 | 1 );
body?: (0 | 1 );
coverImage?: (0 | 1 );
publishedAt?: (0 | 1 );
heroLocales?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};
};
};

          
            remove: {
set: {
_id: string;
hardCascade?: boolean;
};
};

          
            count: {
set: {
search?: string;
status?: ("draft" | "published" | "all" );
categoryId?: string;
tagIds?: string[];
selected_language?: ("en" | "fa" | "ar" );
heroLocale?: ("en" | "fa" | "ar" );
};
};

          
          }

        
        donationLink: {

      
            add: {
set: {
key: string;
url: string;
provider?: string;
amountOptions?: number[];
title: {
fa?: string;
en?: string;
ar?: string;
};
description: {
fa?: string;
en?: string;
ar?: string;
};
ctaLabel?: {
fa?: string;
en?: string;
ar?: string;
};
visible?: boolean;
active?: boolean;
order?: number;
};
get: {
_id?: (0 | 1 );
key?: (0 | 1 );
provider?: (0 | 1 );
url?: (0 | 1 );
amountOptions?: (0 | 1 );
title?: (0 | 1 );
description?: (0 | 1 );
ctaLabel?: (0 | 1 );
visible?: (0 | 1 );
active?: (0 | 1 );
order?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            get: {
set: {
_id: string;
};
get: {
_id?: (0 | 1 );
key?: (0 | 1 );
provider?: (0 | 1 );
url?: (0 | 1 );
amountOptions?: (0 | 1 );
title?: (0 | 1 );
description?: (0 | 1 );
ctaLabel?: (0 | 1 );
visible?: (0 | 1 );
active?: (0 | 1 );
order?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            gets: {
set: {
page?: number;
limit?: number;
skip?: number;
visible?: boolean;
active?: boolean;
all?: boolean;
};
get: {
_id?: (0 | 1 );
key?: (0 | 1 );
provider?: (0 | 1 );
url?: (0 | 1 );
amountOptions?: (0 | 1 );
title?: (0 | 1 );
description?: (0 | 1 );
ctaLabel?: (0 | 1 );
visible?: (0 | 1 );
active?: (0 | 1 );
order?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            update: {
set: {
_id: string;
key?: string;
url?: string;
provider?: string;
amountOptions?: number[];
title?: {
fa?: string;
en?: string;
ar?: string;
};
description?: {
fa?: string;
en?: string;
ar?: string;
};
ctaLabel?: {
fa?: string;
en?: string;
ar?: string;
};
visible?: boolean;
active?: boolean;
order?: number;
};
get: {
_id?: (0 | 1 );
key?: (0 | 1 );
provider?: (0 | 1 );
url?: (0 | 1 );
amountOptions?: (0 | 1 );
title?: (0 | 1 );
description?: (0 | 1 );
ctaLabel?: (0 | 1 );
visible?: (0 | 1 );
active?: (0 | 1 );
order?: (0 | 1 );
createdAt?: (0 | 1 );
updatedAt?: (0 | 1 );
};
};

          
            remove: {
set: {
_id: string;
hardCascade?: boolean;
};
};

          
            count: {
set: {
visible?: boolean;
active?: boolean;
all?: boolean;
};
};

          
          }

        
        }

      
    };

  
export type DeepPartial<T> = {
	[P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export const lesanApi = (
	{ URL, settings, baseHeaders }: {
		URL: string;
		settings?: Record<string, any>;
		baseHeaders?: Record<string, any>;
	},
) => {
	const setting = {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			...baseHeaders,
		},
		...settings,
	};

	const setHeaders = (headers: Record<string, any>) => {
		setting.headers = {
			...setting.headers,
			...headers,
		};
	};

	const getSetting = () => setting;

	const send = async <
		TService extends keyof ReqType,
		TModel extends keyof ReqType[TService],
		TAct extends keyof ReqType[TService][TModel],
    // @ts-ignore: Unreachable code error
		TSet extends DeepPartial<ReqType[TService][TModel][TAct]["set"]>,
    // @ts-ignore: Unreachable code error
		TGet extends DeepPartial<ReqType[TService][TModel][TAct]["get"]>,
	>(body: {
		service?: TService;
		model: TModel;
		act: TAct;
		details: {
			set: TSet;
			get: TGet;
		};
	}, additionalHeaders?: Record<string, any>) => {
		const req = await fetch(URL, {
			...getSetting(),
			headers: {
				...getSetting().headers,
				...additionalHeaders,
		    connection: "keep-alive",
			},
			body: JSON.stringify(body),
		});

		return await req.json();
	};

	return { send, setHeaders };
};

  